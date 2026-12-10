/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 18.0, "minX": 0.0, "maxY": 894.0, "series": [{"data": [[0.0, 18.0], [0.1, 32.0], [0.2, 48.0], [0.3, 61.0], [0.4, 67.0], [0.5, 71.0], [0.6, 76.0], [0.7, 80.0], [0.8, 84.0], [0.9, 87.0], [1.0, 91.0], [1.1, 95.0], [1.2, 97.0], [1.3, 99.0], [1.4, 103.0], [1.5, 106.0], [1.6, 109.0], [1.7, 113.0], [1.8, 115.0], [1.9, 117.0], [2.0, 119.0], [2.1, 122.0], [2.2, 123.0], [2.3, 126.0], [2.4, 127.0], [2.5, 128.0], [2.6, 130.0], [2.7, 131.0], [2.8, 132.0], [2.9, 133.0], [3.0, 133.0], [3.1, 135.0], [3.2, 135.0], [3.3, 136.0], [3.4, 137.0], [3.5, 138.0], [3.6, 139.0], [3.7, 140.0], [3.8, 140.0], [3.9, 141.0], [4.0, 142.0], [4.1, 143.0], [4.2, 144.0], [4.3, 145.0], [4.4, 146.0], [4.5, 147.0], [4.6, 148.0], [4.7, 148.0], [4.8, 149.0], [4.9, 150.0], [5.0, 151.0], [5.1, 151.0], [5.2, 152.0], [5.3, 153.0], [5.4, 154.0], [5.5, 155.0], [5.6, 156.0], [5.7, 156.0], [5.8, 157.0], [5.9, 158.0], [6.0, 158.0], [6.1, 159.0], [6.2, 160.0], [6.3, 161.0], [6.4, 161.0], [6.5, 162.0], [6.6, 162.0], [6.7, 163.0], [6.8, 164.0], [6.9, 165.0], [7.0, 165.0], [7.1, 166.0], [7.2, 166.0], [7.3, 167.0], [7.4, 168.0], [7.5, 168.0], [7.6, 169.0], [7.7, 170.0], [7.8, 170.0], [7.9, 171.0], [8.0, 172.0], [8.1, 172.0], [8.2, 173.0], [8.3, 174.0], [8.4, 174.0], [8.5, 175.0], [8.6, 176.0], [8.7, 176.0], [8.8, 177.0], [8.9, 177.0], [9.0, 178.0], [9.1, 179.0], [9.2, 179.0], [9.3, 180.0], [9.4, 180.0], [9.5, 181.0], [9.6, 181.0], [9.7, 182.0], [9.8, 182.0], [9.9, 183.0], [10.0, 183.0], [10.1, 184.0], [10.2, 184.0], [10.3, 185.0], [10.4, 185.0], [10.5, 186.0], [10.6, 187.0], [10.7, 187.0], [10.8, 188.0], [10.9, 188.0], [11.0, 189.0], [11.1, 189.0], [11.2, 190.0], [11.3, 190.0], [11.4, 191.0], [11.5, 191.0], [11.6, 192.0], [11.7, 192.0], [11.8, 193.0], [11.9, 194.0], [12.0, 195.0], [12.1, 195.0], [12.2, 196.0], [12.3, 197.0], [12.4, 197.0], [12.5, 198.0], [12.6, 199.0], [12.7, 199.0], [12.8, 200.0], [12.9, 200.0], [13.0, 201.0], [13.1, 201.0], [13.2, 202.0], [13.3, 203.0], [13.4, 203.0], [13.5, 204.0], [13.6, 205.0], [13.7, 206.0], [13.8, 206.0], [13.9, 207.0], [14.0, 208.0], [14.1, 208.0], [14.2, 208.0], [14.3, 209.0], [14.4, 209.0], [14.5, 210.0], [14.6, 210.0], [14.7, 210.0], [14.8, 211.0], [14.9, 212.0], [15.0, 212.0], [15.1, 213.0], [15.2, 213.0], [15.3, 214.0], [15.4, 215.0], [15.5, 216.0], [15.6, 216.0], [15.7, 216.0], [15.8, 217.0], [15.9, 218.0], [16.0, 218.0], [16.1, 218.0], [16.2, 219.0], [16.3, 219.0], [16.4, 220.0], [16.5, 220.0], [16.6, 221.0], [16.7, 221.0], [16.8, 222.0], [16.9, 222.0], [17.0, 222.0], [17.1, 223.0], [17.2, 223.0], [17.3, 223.0], [17.4, 224.0], [17.5, 224.0], [17.6, 225.0], [17.7, 225.0], [17.8, 226.0], [17.9, 226.0], [18.0, 227.0], [18.1, 227.0], [18.2, 228.0], [18.3, 228.0], [18.4, 229.0], [18.5, 229.0], [18.6, 229.0], [18.7, 230.0], [18.8, 230.0], [18.9, 230.0], [19.0, 231.0], [19.1, 231.0], [19.2, 231.0], [19.3, 232.0], [19.4, 232.0], [19.5, 232.0], [19.6, 233.0], [19.7, 233.0], [19.8, 233.0], [19.9, 234.0], [20.0, 234.0], [20.1, 235.0], [20.2, 235.0], [20.3, 235.0], [20.4, 236.0], [20.5, 236.0], [20.6, 237.0], [20.7, 237.0], [20.8, 237.0], [20.9, 238.0], [21.0, 238.0], [21.1, 239.0], [21.2, 239.0], [21.3, 239.0], [21.4, 240.0], [21.5, 241.0], [21.6, 241.0], [21.7, 242.0], [21.8, 242.0], [21.9, 243.0], [22.0, 243.0], [22.1, 243.0], [22.2, 244.0], [22.3, 244.0], [22.4, 245.0], [22.5, 245.0], [22.6, 246.0], [22.7, 246.0], [22.8, 247.0], [22.9, 247.0], [23.0, 247.0], [23.1, 248.0], [23.2, 248.0], [23.3, 248.0], [23.4, 249.0], [23.5, 249.0], [23.6, 249.0], [23.7, 250.0], [23.8, 250.0], [23.9, 251.0], [24.0, 251.0], [24.1, 251.0], [24.2, 252.0], [24.3, 252.0], [24.4, 253.0], [24.5, 253.0], [24.6, 253.0], [24.7, 254.0], [24.8, 254.0], [24.9, 254.0], [25.0, 255.0], [25.1, 255.0], [25.2, 255.0], [25.3, 256.0], [25.4, 256.0], [25.5, 257.0], [25.6, 257.0], [25.7, 257.0], [25.8, 258.0], [25.9, 258.0], [26.0, 258.0], [26.1, 259.0], [26.2, 259.0], [26.3, 259.0], [26.4, 259.0], [26.5, 260.0], [26.6, 260.0], [26.7, 261.0], [26.8, 261.0], [26.9, 261.0], [27.0, 262.0], [27.1, 262.0], [27.2, 262.0], [27.3, 262.0], [27.4, 263.0], [27.5, 263.0], [27.6, 263.0], [27.7, 264.0], [27.8, 264.0], [27.9, 264.0], [28.0, 264.0], [28.1, 265.0], [28.2, 265.0], [28.3, 265.0], [28.4, 266.0], [28.5, 266.0], [28.6, 266.0], [28.7, 267.0], [28.8, 267.0], [28.9, 267.0], [29.0, 268.0], [29.1, 268.0], [29.2, 268.0], [29.3, 269.0], [29.4, 269.0], [29.5, 269.0], [29.6, 269.0], [29.7, 270.0], [29.8, 270.0], [29.9, 270.0], [30.0, 271.0], [30.1, 271.0], [30.2, 271.0], [30.3, 272.0], [30.4, 272.0], [30.5, 272.0], [30.6, 273.0], [30.7, 273.0], [30.8, 273.0], [30.9, 274.0], [31.0, 274.0], [31.1, 274.0], [31.2, 275.0], [31.3, 275.0], [31.4, 275.0], [31.5, 276.0], [31.6, 276.0], [31.7, 276.0], [31.8, 277.0], [31.9, 277.0], [32.0, 277.0], [32.1, 278.0], [32.2, 278.0], [32.3, 278.0], [32.4, 279.0], [32.5, 279.0], [32.6, 279.0], [32.7, 280.0], [32.8, 280.0], [32.9, 280.0], [33.0, 281.0], [33.1, 281.0], [33.2, 282.0], [33.3, 282.0], [33.4, 282.0], [33.5, 283.0], [33.6, 283.0], [33.7, 283.0], [33.8, 284.0], [33.9, 284.0], [34.0, 284.0], [34.1, 285.0], [34.2, 285.0], [34.3, 285.0], [34.4, 285.0], [34.5, 286.0], [34.6, 286.0], [34.7, 286.0], [34.8, 287.0], [34.9, 287.0], [35.0, 287.0], [35.1, 288.0], [35.2, 288.0], [35.3, 288.0], [35.4, 288.0], [35.5, 289.0], [35.6, 289.0], [35.7, 289.0], [35.8, 290.0], [35.9, 290.0], [36.0, 290.0], [36.1, 291.0], [36.2, 291.0], [36.3, 291.0], [36.4, 291.0], [36.5, 291.0], [36.6, 292.0], [36.7, 292.0], [36.8, 292.0], [36.9, 293.0], [37.0, 293.0], [37.1, 293.0], [37.2, 294.0], [37.3, 294.0], [37.4, 294.0], [37.5, 294.0], [37.6, 295.0], [37.7, 295.0], [37.8, 295.0], [37.9, 296.0], [38.0, 296.0], [38.1, 296.0], [38.2, 297.0], [38.3, 297.0], [38.4, 297.0], [38.5, 297.0], [38.6, 298.0], [38.7, 298.0], [38.8, 298.0], [38.9, 298.0], [39.0, 299.0], [39.1, 299.0], [39.2, 300.0], [39.3, 300.0], [39.4, 300.0], [39.5, 300.0], [39.6, 301.0], [39.7, 301.0], [39.8, 301.0], [39.9, 302.0], [40.0, 302.0], [40.1, 302.0], [40.2, 303.0], [40.3, 303.0], [40.4, 303.0], [40.5, 303.0], [40.6, 304.0], [40.7, 304.0], [40.8, 304.0], [40.9, 304.0], [41.0, 305.0], [41.1, 305.0], [41.2, 305.0], [41.3, 305.0], [41.4, 306.0], [41.5, 306.0], [41.6, 306.0], [41.7, 306.0], [41.8, 307.0], [41.9, 307.0], [42.0, 307.0], [42.1, 308.0], [42.2, 308.0], [42.3, 308.0], [42.4, 309.0], [42.5, 309.0], [42.6, 309.0], [42.7, 310.0], [42.8, 310.0], [42.9, 310.0], [43.0, 310.0], [43.1, 311.0], [43.2, 311.0], [43.3, 311.0], [43.4, 311.0], [43.5, 312.0], [43.6, 312.0], [43.7, 312.0], [43.8, 313.0], [43.9, 313.0], [44.0, 313.0], [44.1, 313.0], [44.2, 314.0], [44.3, 314.0], [44.4, 315.0], [44.5, 315.0], [44.6, 315.0], [44.7, 315.0], [44.8, 316.0], [44.9, 316.0], [45.0, 316.0], [45.1, 317.0], [45.2, 317.0], [45.3, 317.0], [45.4, 318.0], [45.5, 318.0], [45.6, 318.0], [45.7, 318.0], [45.8, 319.0], [45.9, 319.0], [46.0, 319.0], [46.1, 319.0], [46.2, 320.0], [46.3, 320.0], [46.4, 320.0], [46.5, 321.0], [46.6, 321.0], [46.7, 321.0], [46.8, 321.0], [46.9, 322.0], [47.0, 322.0], [47.1, 322.0], [47.2, 322.0], [47.3, 323.0], [47.4, 323.0], [47.5, 323.0], [47.6, 324.0], [47.7, 324.0], [47.8, 324.0], [47.9, 324.0], [48.0, 325.0], [48.1, 325.0], [48.2, 325.0], [48.3, 326.0], [48.4, 326.0], [48.5, 326.0], [48.6, 326.0], [48.7, 326.0], [48.8, 327.0], [48.9, 327.0], [49.0, 327.0], [49.1, 327.0], [49.2, 328.0], [49.3, 328.0], [49.4, 328.0], [49.5, 328.0], [49.6, 329.0], [49.7, 329.0], [49.8, 329.0], [49.9, 330.0], [50.0, 330.0], [50.1, 330.0], [50.2, 330.0], [50.3, 331.0], [50.4, 331.0], [50.5, 331.0], [50.6, 331.0], [50.7, 332.0], [50.8, 332.0], [50.9, 332.0], [51.0, 332.0], [51.1, 333.0], [51.2, 333.0], [51.3, 333.0], [51.4, 334.0], [51.5, 334.0], [51.6, 334.0], [51.7, 334.0], [51.8, 335.0], [51.9, 335.0], [52.0, 335.0], [52.1, 336.0], [52.2, 336.0], [52.3, 336.0], [52.4, 337.0], [52.5, 337.0], [52.6, 337.0], [52.7, 338.0], [52.8, 338.0], [52.9, 338.0], [53.0, 338.0], [53.1, 339.0], [53.2, 339.0], [53.3, 339.0], [53.4, 340.0], [53.5, 340.0], [53.6, 340.0], [53.7, 340.0], [53.8, 341.0], [53.9, 341.0], [54.0, 341.0], [54.1, 341.0], [54.2, 342.0], [54.3, 342.0], [54.4, 342.0], [54.5, 342.0], [54.6, 343.0], [54.7, 343.0], [54.8, 343.0], [54.9, 343.0], [55.0, 344.0], [55.1, 344.0], [55.2, 344.0], [55.3, 345.0], [55.4, 345.0], [55.5, 345.0], [55.6, 345.0], [55.7, 346.0], [55.8, 346.0], [55.9, 346.0], [56.0, 347.0], [56.1, 347.0], [56.2, 347.0], [56.3, 347.0], [56.4, 348.0], [56.5, 348.0], [56.6, 348.0], [56.7, 349.0], [56.8, 349.0], [56.9, 349.0], [57.0, 350.0], [57.1, 350.0], [57.2, 351.0], [57.3, 351.0], [57.4, 351.0], [57.5, 351.0], [57.6, 351.0], [57.7, 352.0], [57.8, 352.0], [57.9, 352.0], [58.0, 353.0], [58.1, 353.0], [58.2, 353.0], [58.3, 353.0], [58.4, 354.0], [58.5, 354.0], [58.6, 354.0], [58.7, 355.0], [58.8, 355.0], [58.9, 355.0], [59.0, 355.0], [59.1, 356.0], [59.2, 356.0], [59.3, 356.0], [59.4, 356.0], [59.5, 357.0], [59.6, 357.0], [59.7, 357.0], [59.8, 357.0], [59.9, 358.0], [60.0, 358.0], [60.1, 358.0], [60.2, 359.0], [60.3, 359.0], [60.4, 359.0], [60.5, 360.0], [60.6, 360.0], [60.7, 360.0], [60.8, 361.0], [60.9, 361.0], [61.0, 361.0], [61.1, 362.0], [61.2, 362.0], [61.3, 363.0], [61.4, 363.0], [61.5, 363.0], [61.6, 364.0], [61.7, 364.0], [61.8, 364.0], [61.9, 365.0], [62.0, 365.0], [62.1, 366.0], [62.2, 366.0], [62.3, 366.0], [62.4, 367.0], [62.5, 367.0], [62.6, 367.0], [62.7, 368.0], [62.8, 368.0], [62.9, 368.0], [63.0, 369.0], [63.1, 369.0], [63.2, 370.0], [63.3, 370.0], [63.4, 371.0], [63.5, 371.0], [63.6, 371.0], [63.7, 372.0], [63.8, 372.0], [63.9, 372.0], [64.0, 373.0], [64.1, 373.0], [64.2, 373.0], [64.3, 373.0], [64.4, 374.0], [64.5, 374.0], [64.6, 375.0], [64.7, 375.0], [64.8, 375.0], [64.9, 376.0], [65.0, 376.0], [65.1, 376.0], [65.2, 377.0], [65.3, 377.0], [65.4, 378.0], [65.5, 378.0], [65.6, 378.0], [65.7, 379.0], [65.8, 379.0], [65.9, 380.0], [66.0, 380.0], [66.1, 380.0], [66.2, 381.0], [66.3, 381.0], [66.4, 382.0], [66.5, 382.0], [66.6, 382.0], [66.7, 383.0], [66.8, 383.0], [66.9, 384.0], [67.0, 384.0], [67.1, 384.0], [67.2, 385.0], [67.3, 385.0], [67.4, 386.0], [67.5, 386.0], [67.6, 386.0], [67.7, 387.0], [67.8, 387.0], [67.9, 388.0], [68.0, 388.0], [68.1, 388.0], [68.2, 389.0], [68.3, 389.0], [68.4, 389.0], [68.5, 390.0], [68.6, 390.0], [68.7, 390.0], [68.8, 391.0], [68.9, 391.0], [69.0, 391.0], [69.1, 392.0], [69.2, 392.0], [69.3, 393.0], [69.4, 393.0], [69.5, 394.0], [69.6, 394.0], [69.7, 394.0], [69.8, 395.0], [69.9, 395.0], [70.0, 395.0], [70.1, 396.0], [70.2, 396.0], [70.3, 396.0], [70.4, 397.0], [70.5, 397.0], [70.6, 398.0], [70.7, 398.0], [70.8, 398.0], [70.9, 399.0], [71.0, 399.0], [71.1, 399.0], [71.2, 400.0], [71.3, 400.0], [71.4, 401.0], [71.5, 401.0], [71.6, 402.0], [71.7, 402.0], [71.8, 402.0], [71.9, 403.0], [72.0, 403.0], [72.1, 404.0], [72.2, 404.0], [72.3, 405.0], [72.4, 405.0], [72.5, 406.0], [72.6, 406.0], [72.7, 406.0], [72.8, 407.0], [72.9, 407.0], [73.0, 408.0], [73.1, 408.0], [73.2, 408.0], [73.3, 409.0], [73.4, 409.0], [73.5, 410.0], [73.6, 410.0], [73.7, 410.0], [73.8, 411.0], [73.9, 411.0], [74.0, 412.0], [74.1, 412.0], [74.2, 412.0], [74.3, 412.0], [74.4, 413.0], [74.5, 413.0], [74.6, 413.0], [74.7, 414.0], [74.8, 414.0], [74.9, 414.0], [75.0, 415.0], [75.1, 415.0], [75.2, 416.0], [75.3, 416.0], [75.4, 416.0], [75.5, 417.0], [75.6, 418.0], [75.7, 418.0], [75.8, 418.0], [75.9, 419.0], [76.0, 419.0], [76.1, 419.0], [76.2, 420.0], [76.3, 420.0], [76.4, 421.0], [76.5, 421.0], [76.6, 422.0], [76.7, 422.0], [76.8, 422.0], [76.9, 423.0], [77.0, 424.0], [77.1, 424.0], [77.2, 424.0], [77.3, 425.0], [77.4, 425.0], [77.5, 425.0], [77.6, 426.0], [77.7, 426.0], [77.8, 426.0], [77.9, 427.0], [78.0, 428.0], [78.1, 428.0], [78.2, 428.0], [78.3, 429.0], [78.4, 429.0], [78.5, 430.0], [78.6, 431.0], [78.7, 431.0], [78.8, 431.0], [78.9, 432.0], [79.0, 432.0], [79.1, 433.0], [79.2, 434.0], [79.3, 434.0], [79.4, 435.0], [79.5, 435.0], [79.6, 436.0], [79.7, 436.0], [79.8, 437.0], [79.9, 437.0], [80.0, 438.0], [80.1, 438.0], [80.2, 439.0], [80.3, 439.0], [80.4, 440.0], [80.5, 440.0], [80.6, 441.0], [80.7, 441.0], [80.8, 442.0], [80.9, 443.0], [81.0, 443.0], [81.1, 444.0], [81.2, 444.0], [81.3, 444.0], [81.4, 445.0], [81.5, 446.0], [81.6, 446.0], [81.7, 447.0], [81.8, 447.0], [81.9, 448.0], [82.0, 448.0], [82.1, 449.0], [82.2, 450.0], [82.3, 450.0], [82.4, 450.0], [82.5, 451.0], [82.6, 452.0], [82.7, 452.0], [82.8, 453.0], [82.9, 454.0], [83.0, 454.0], [83.1, 455.0], [83.2, 456.0], [83.3, 456.0], [83.4, 457.0], [83.5, 457.0], [83.6, 458.0], [83.7, 459.0], [83.8, 459.0], [83.9, 460.0], [84.0, 460.0], [84.1, 461.0], [84.2, 461.0], [84.3, 462.0], [84.4, 462.0], [84.5, 462.0], [84.6, 463.0], [84.7, 463.0], [84.8, 464.0], [84.9, 465.0], [85.0, 465.0], [85.1, 465.0], [85.2, 466.0], [85.3, 467.0], [85.4, 467.0], [85.5, 468.0], [85.6, 468.0], [85.7, 469.0], [85.8, 469.0], [85.9, 470.0], [86.0, 471.0], [86.1, 472.0], [86.2, 472.0], [86.3, 473.0], [86.4, 473.0], [86.5, 474.0], [86.6, 475.0], [86.7, 475.0], [86.8, 476.0], [86.9, 476.0], [87.0, 477.0], [87.1, 478.0], [87.2, 479.0], [87.3, 479.0], [87.4, 480.0], [87.5, 480.0], [87.6, 482.0], [87.7, 482.0], [87.8, 483.0], [87.9, 484.0], [88.0, 485.0], [88.1, 486.0], [88.2, 486.0], [88.3, 487.0], [88.4, 488.0], [88.5, 488.0], [88.6, 489.0], [88.7, 489.0], [88.8, 490.0], [88.9, 490.0], [89.0, 491.0], [89.1, 492.0], [89.2, 492.0], [89.3, 494.0], [89.4, 495.0], [89.5, 495.0], [89.6, 496.0], [89.7, 497.0], [89.8, 498.0], [89.9, 499.0], [90.0, 500.0], [90.1, 500.0], [90.2, 501.0], [90.3, 502.0], [90.4, 503.0], [90.5, 504.0], [90.6, 505.0], [90.7, 505.0], [90.8, 506.0], [90.9, 507.0], [91.0, 507.0], [91.1, 508.0], [91.2, 509.0], [91.3, 510.0], [91.4, 512.0], [91.5, 513.0], [91.6, 514.0], [91.7, 515.0], [91.8, 516.0], [91.9, 517.0], [92.0, 518.0], [92.1, 519.0], [92.2, 520.0], [92.3, 521.0], [92.4, 522.0], [92.5, 524.0], [92.6, 525.0], [92.7, 526.0], [92.8, 527.0], [92.9, 529.0], [93.0, 529.0], [93.1, 531.0], [93.2, 532.0], [93.3, 533.0], [93.4, 534.0], [93.5, 535.0], [93.6, 537.0], [93.7, 538.0], [93.8, 538.0], [93.9, 539.0], [94.0, 541.0], [94.1, 542.0], [94.2, 544.0], [94.3, 546.0], [94.4, 548.0], [94.5, 549.0], [94.6, 551.0], [94.7, 553.0], [94.8, 554.0], [94.9, 556.0], [95.0, 558.0], [95.1, 560.0], [95.2, 562.0], [95.3, 564.0], [95.4, 566.0], [95.5, 568.0], [95.6, 570.0], [95.7, 572.0], [95.8, 573.0], [95.9, 574.0], [96.0, 576.0], [96.1, 578.0], [96.2, 579.0], [96.3, 581.0], [96.4, 583.0], [96.5, 586.0], [96.6, 588.0], [96.7, 590.0], [96.8, 593.0], [96.9, 594.0], [97.0, 596.0], [97.1, 600.0], [97.2, 603.0], [97.3, 606.0], [97.4, 610.0], [97.5, 613.0], [97.6, 616.0], [97.7, 620.0], [97.8, 625.0], [97.9, 628.0], [98.0, 630.0], [98.1, 633.0], [98.2, 638.0], [98.3, 641.0], [98.4, 644.0], [98.5, 648.0], [98.6, 653.0], [98.7, 660.0], [98.8, 668.0], [98.9, 674.0], [99.0, 679.0], [99.1, 687.0], [99.2, 693.0], [99.3, 696.0], [99.4, 699.0], [99.5, 707.0], [99.6, 716.0], [99.7, 725.0], [99.8, 745.0], [99.9, 787.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 9.0, "minX": 0.0, "maxY": 5420.0, "series": [{"data": [[0.0, 221.0], [300.0, 5420.0], [600.0, 395.0], [700.0, 92.0], [400.0, 3198.0], [200.0, 4486.0], [100.0, 1944.0], [800.0, 9.0], [500.0, 1203.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 800.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 1678.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 15290.0, "series": [{"data": [[0.0, 15290.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 1678.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 46.40950669715773, "minX": 1.79686926E12, "maxY": 50.0, "series": [{"data": [[1.79686932E12, 50.0], [1.79686926E12, 46.40950669715773], [1.79686938E12, 49.42703461178673]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686938E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 56.27586206896552, "minX": 1.0, "maxY": 668.375, "series": [{"data": [[2.0, 408.0], [3.0, 410.0], [4.0, 413.0], [5.0, 412.0], [6.0, 393.5], [7.0, 238.66666666666669], [8.0, 56.27586206896552], [9.0, 90.75], [10.0, 91.91666666666666], [11.0, 93.96551724137932], [12.0, 117.27272727272728], [13.0, 97.79310344827586], [14.0, 102.47999999999999], [15.0, 115.7037037037037], [16.0, 123.18181818181817], [17.0, 179.2692307692308], [18.0, 183.13636363636363], [19.0, 153.39285714285714], [20.0, 133.56666666666666], [21.0, 138.1142857142857], [22.0, 165.23076923076923], [23.0, 157.00000000000006], [24.0, 184.12500000000003], [25.0, 344.1428571428571], [26.0, 287.92307692307696], [27.0, 318.7692307692308], [28.0, 256.7], [29.0, 191.09677419354838], [30.0, 219.73333333333335], [31.0, 258.8888888888889], [32.0, 289.00000000000006], [33.0, 231.24999999999997], [34.0, 300.4], [35.0, 308.5789473684211], [36.0, 359.86956521739137], [37.0, 355.9], [38.0, 373.2272727272727], [39.0, 326.14285714285717], [40.0, 299.7], [41.0, 415.44444444444446], [42.0, 546.0666666666665], [43.0, 632.1666666666666], [44.0, 668.375], [45.0, 560.3], [46.0, 480.7692307692308], [47.0, 374.03448275862075], [48.0, 325.31249999999994], [49.0, 329.0416666666667], [50.0, 344.6994357366755], [1.0, 409.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.63236680810912, 338.8824257425744]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 6235.833333333333, "minX": 1.79686926E12, "maxY": 1188666.6833333333, "series": [{"data": [[1.79686932E12, 1188666.6833333333], [1.79686926E12, 835652.6], [1.79686938E12, 291844.45]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79686932E12, 25398.333333333332], [1.79686926E12, 17855.833333333332], [1.79686938E12, 6235.833333333333]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686938E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 331.14292714799154, "minX": 1.79686926E12, "maxY": 343.9872531005984, "series": [{"data": [[1.79686932E12, 343.9872531005984], [1.79686926E12, 331.14292714799154], [1.79686938E12, 340.2521047708141]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686938E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 331.1192420777524, "minX": 1.79686926E12, "maxY": 343.9804777216347, "series": [{"data": [[1.79686932E12, 343.9804777216347], [1.79686926E12, 331.1192420777524], [1.79686938E12, 340.24555659494854]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686938E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79686926E12, "maxY": 1.8116628552760543, "series": [{"data": [[1.79686932E12, 1.2834175470831408], [1.79686926E12, 1.8116628552760543], [1.79686938E12, 0.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686938E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 18.0, "minX": 1.79686926E12, "maxY": 894.0, "series": [{"data": [[1.79686932E12, 815.0], [1.79686926E12, 894.0], [1.79686938E12, 721.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79686932E12, 515.0], [1.79686926E12, 477.0], [1.79686938E12, 524.2000000000003]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79686932E12, 698.0], [1.79686926E12, 596.539999999999], [1.79686938E12, 673.4400000000005]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79686932E12, 580.0], [1.79686926E12, 518.0], [1.79686938E12, 584.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79686932E12, 92.0], [1.79686926E12, 18.0], [1.79686938E12, 96.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79686932E12, 328.0], [1.79686926E12, 332.0], [1.79686938E12, 325.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686938E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 45.5, "minX": 56.0, "maxY": 620.0, "series": [{"data": [[56.0, 45.5], [71.0, 485.0], [73.0, 607.0], [77.0, 460.0], [83.0, 620.0], [85.0, 616.0], [91.0, 483.0], [90.0, 485.0], [96.0, 412.0], [103.0, 258.0], [102.0, 496.0], [107.0, 336.0], [105.0, 446.0], [111.0, 395.5], [114.0, 505.5], [113.0, 429.0], [115.0, 392.0], [118.0, 372.0], [119.0, 428.0], [117.0, 509.0], [123.0, 353.0], [122.0, 361.5], [120.0, 400.0], [126.0, 369.5], [127.0, 355.0], [124.0, 387.5], [135.0, 400.0], [131.0, 370.0], [133.0, 357.0], [132.0, 357.0], [128.0, 390.0], [129.0, 358.0], [142.0, 310.5], [136.0, 351.0], [137.0, 417.0], [140.0, 383.0], [141.0, 355.5], [151.0, 328.0], [148.0, 274.0], [147.0, 320.5], [149.0, 344.0], [145.0, 296.0], [153.0, 277.0], [155.0, 330.5], [158.0, 291.5], [152.0, 289.5], [161.0, 319.0], [162.0, 300.0], [165.0, 267.0], [166.0, 275.5], [172.0, 282.5], [168.0, 268.0], [171.0, 269.0], [170.0, 254.5], [169.0, 315.0], [173.0, 270.5], [175.0, 319.0], [182.0, 256.0], [178.0, 289.0], [183.0, 272.0], [188.0, 262.0], [189.0, 218.0], [195.0, 243.0], [198.0, 202.0], [194.0, 234.0], [192.0, 260.5], [199.0, 231.0], [207.0, 239.5], [215.0, 234.5], [214.0, 221.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 215.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 45.0, "minX": 56.0, "maxY": 619.0, "series": [{"data": [[56.0, 45.0], [71.0, 485.0], [73.0, 607.0], [77.0, 460.0], [83.0, 619.0], [85.0, 616.0], [91.0, 483.0], [90.0, 485.0], [96.0, 412.0], [103.0, 258.0], [102.0, 496.0], [107.0, 336.0], [105.0, 446.0], [111.0, 395.5], [114.0, 505.5], [113.0, 429.0], [115.0, 392.0], [118.0, 372.0], [119.0, 428.0], [117.0, 509.0], [123.0, 353.0], [122.0, 361.5], [120.0, 400.0], [126.0, 369.5], [127.0, 355.0], [124.0, 387.5], [135.0, 400.0], [131.0, 370.0], [133.0, 357.0], [132.0, 357.0], [128.0, 390.0], [129.0, 358.0], [142.0, 310.5], [136.0, 351.0], [137.0, 417.0], [140.0, 383.0], [141.0, 355.5], [151.0, 328.0], [148.0, 274.0], [147.0, 320.5], [149.0, 344.0], [145.0, 296.0], [153.0, 277.0], [155.0, 330.5], [158.0, 291.5], [152.0, 289.5], [161.0, 319.0], [162.0, 300.0], [165.0, 267.0], [166.0, 275.5], [172.0, 282.5], [168.0, 268.0], [171.0, 269.0], [170.0, 254.5], [169.0, 315.0], [173.0, 270.5], [175.0, 319.0], [182.0, 256.0], [178.0, 289.0], [183.0, 272.0], [188.0, 262.0], [189.0, 218.0], [195.0, 243.0], [198.0, 202.0], [194.0, 234.0], [192.0, 260.5], [199.0, 231.0], [207.0, 239.5], [215.0, 234.5], [214.0, 221.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 215.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 34.8, "minX": 1.79686926E12, "maxY": 145.13333333333333, "series": [{"data": [[1.79686932E12, 145.13333333333333], [1.79686926E12, 102.86666666666666], [1.79686938E12, 34.8]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686938E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 35.63333333333333, "minX": 1.79686926E12, "maxY": 145.13333333333333, "series": [{"data": [[1.79686932E12, 145.13333333333333], [1.79686926E12, 102.03333333333333], [1.79686938E12, 35.63333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79686938E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 35.63333333333333, "minX": 1.79686926E12, "maxY": 145.13333333333333, "series": [{"data": [[1.79686932E12, 145.13333333333333], [1.79686926E12, 102.03333333333333], [1.79686938E12, 35.63333333333333]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686938E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 35.63333333333333, "minX": 1.79686926E12, "maxY": 145.13333333333333, "series": [{"data": [[1.79686932E12, 145.13333333333333], [1.79686926E12, 102.03333333333333], [1.79686938E12, 35.63333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79686938E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

