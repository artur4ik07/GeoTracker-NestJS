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
        data: {"result": {"minY": 121.0, "minX": 0.0, "maxY": 4038.0, "series": [{"data": [[0.0, 121.0], [0.1, 148.0], [0.2, 154.0], [0.3, 157.0], [0.4, 162.0], [0.5, 168.0], [0.6, 176.0], [0.7, 178.0], [0.8, 181.0], [0.9, 184.0], [1.0, 191.0], [1.1, 200.0], [1.2, 210.0], [1.3, 229.0], [1.4, 243.0], [1.5, 260.0], [1.6, 270.0], [1.7, 277.0], [1.8, 282.0], [1.9, 286.0], [2.0, 290.0], [2.1, 294.0], [2.2, 301.0], [2.3, 304.0], [2.4, 307.0], [2.5, 311.0], [2.6, 313.0], [2.7, 315.0], [2.8, 317.0], [2.9, 318.0], [3.0, 319.0], [3.1, 320.0], [3.2, 321.0], [3.3, 321.0], [3.4, 322.0], [3.5, 322.0], [3.6, 323.0], [3.7, 323.0], [3.8, 324.0], [3.9, 324.0], [4.0, 325.0], [4.1, 325.0], [4.2, 326.0], [4.3, 326.0], [4.4, 327.0], [4.5, 328.0], [4.6, 328.0], [4.7, 328.0], [4.8, 329.0], [4.9, 329.0], [5.0, 330.0], [5.1, 330.0], [5.2, 331.0], [5.3, 331.0], [5.4, 332.0], [5.5, 332.0], [5.6, 332.0], [5.7, 333.0], [5.8, 333.0], [5.9, 334.0], [6.0, 334.0], [6.1, 334.0], [6.2, 335.0], [6.3, 335.0], [6.4, 336.0], [6.5, 336.0], [6.6, 336.0], [6.7, 337.0], [6.8, 337.0], [6.9, 337.0], [7.0, 338.0], [7.1, 338.0], [7.2, 338.0], [7.3, 339.0], [7.4, 339.0], [7.5, 339.0], [7.6, 340.0], [7.7, 340.0], [7.8, 340.0], [7.9, 340.0], [8.0, 341.0], [8.1, 341.0], [8.2, 341.0], [8.3, 342.0], [8.4, 342.0], [8.5, 342.0], [8.6, 342.0], [8.7, 343.0], [8.8, 343.0], [8.9, 343.0], [9.0, 343.0], [9.1, 344.0], [9.2, 344.0], [9.3, 344.0], [9.4, 345.0], [9.5, 345.0], [9.6, 345.0], [9.7, 346.0], [9.8, 346.0], [9.9, 346.0], [10.0, 346.0], [10.1, 347.0], [10.2, 347.0], [10.3, 347.0], [10.4, 348.0], [10.5, 348.0], [10.6, 348.0], [10.7, 349.0], [10.8, 349.0], [10.9, 349.0], [11.0, 349.0], [11.1, 350.0], [11.2, 350.0], [11.3, 350.0], [11.4, 350.0], [11.5, 351.0], [11.6, 351.0], [11.7, 351.0], [11.8, 351.0], [11.9, 351.0], [12.0, 352.0], [12.1, 352.0], [12.2, 352.0], [12.3, 352.0], [12.4, 353.0], [12.5, 353.0], [12.6, 353.0], [12.7, 353.0], [12.8, 353.0], [12.9, 354.0], [13.0, 354.0], [13.1, 354.0], [13.2, 354.0], [13.3, 355.0], [13.4, 355.0], [13.5, 355.0], [13.6, 355.0], [13.7, 355.0], [13.8, 356.0], [13.9, 356.0], [14.0, 356.0], [14.1, 356.0], [14.2, 357.0], [14.3, 357.0], [14.4, 357.0], [14.5, 357.0], [14.6, 357.0], [14.7, 358.0], [14.8, 358.0], [14.9, 358.0], [15.0, 358.0], [15.1, 358.0], [15.2, 359.0], [15.3, 359.0], [15.4, 359.0], [15.5, 359.0], [15.6, 359.0], [15.7, 360.0], [15.8, 360.0], [15.9, 360.0], [16.0, 360.0], [16.1, 360.0], [16.2, 361.0], [16.3, 361.0], [16.4, 361.0], [16.5, 361.0], [16.6, 361.0], [16.7, 361.0], [16.8, 362.0], [16.9, 362.0], [17.0, 362.0], [17.1, 362.0], [17.2, 362.0], [17.3, 362.0], [17.4, 362.0], [17.5, 363.0], [17.6, 363.0], [17.7, 363.0], [17.8, 363.0], [17.9, 363.0], [18.0, 363.0], [18.1, 364.0], [18.2, 364.0], [18.3, 364.0], [18.4, 364.0], [18.5, 364.0], [18.6, 365.0], [18.7, 365.0], [18.8, 365.0], [18.9, 365.0], [19.0, 365.0], [19.1, 365.0], [19.2, 366.0], [19.3, 366.0], [19.4, 366.0], [19.5, 366.0], [19.6, 366.0], [19.7, 367.0], [19.8, 367.0], [19.9, 367.0], [20.0, 367.0], [20.1, 368.0], [20.2, 368.0], [20.3, 368.0], [20.4, 368.0], [20.5, 368.0], [20.6, 369.0], [20.7, 369.0], [20.8, 369.0], [20.9, 369.0], [21.0, 369.0], [21.1, 369.0], [21.2, 370.0], [21.3, 370.0], [21.4, 370.0], [21.5, 370.0], [21.6, 370.0], [21.7, 370.0], [21.8, 371.0], [21.9, 371.0], [22.0, 371.0], [22.1, 371.0], [22.2, 371.0], [22.3, 371.0], [22.4, 371.0], [22.5, 372.0], [22.6, 372.0], [22.7, 372.0], [22.8, 372.0], [22.9, 372.0], [23.0, 372.0], [23.1, 373.0], [23.2, 373.0], [23.3, 373.0], [23.4, 373.0], [23.5, 373.0], [23.6, 373.0], [23.7, 373.0], [23.8, 374.0], [23.9, 374.0], [24.0, 374.0], [24.1, 374.0], [24.2, 374.0], [24.3, 374.0], [24.4, 375.0], [24.5, 375.0], [24.6, 375.0], [24.7, 375.0], [24.8, 375.0], [24.9, 375.0], [25.0, 376.0], [25.1, 376.0], [25.2, 376.0], [25.3, 376.0], [25.4, 376.0], [25.5, 376.0], [25.6, 376.0], [25.7, 377.0], [25.8, 377.0], [25.9, 377.0], [26.0, 377.0], [26.1, 377.0], [26.2, 377.0], [26.3, 377.0], [26.4, 377.0], [26.5, 378.0], [26.6, 378.0], [26.7, 378.0], [26.8, 378.0], [26.9, 378.0], [27.0, 378.0], [27.1, 379.0], [27.2, 379.0], [27.3, 379.0], [27.4, 379.0], [27.5, 379.0], [27.6, 379.0], [27.7, 379.0], [27.8, 380.0], [27.9, 380.0], [28.0, 380.0], [28.1, 380.0], [28.2, 380.0], [28.3, 380.0], [28.4, 380.0], [28.5, 380.0], [28.6, 381.0], [28.7, 381.0], [28.8, 381.0], [28.9, 381.0], [29.0, 381.0], [29.1, 381.0], [29.2, 381.0], [29.3, 381.0], [29.4, 382.0], [29.5, 382.0], [29.6, 382.0], [29.7, 382.0], [29.8, 382.0], [29.9, 382.0], [30.0, 382.0], [30.1, 383.0], [30.2, 383.0], [30.3, 383.0], [30.4, 383.0], [30.5, 383.0], [30.6, 383.0], [30.7, 383.0], [30.8, 384.0], [30.9, 384.0], [31.0, 384.0], [31.1, 384.0], [31.2, 384.0], [31.3, 384.0], [31.4, 385.0], [31.5, 385.0], [31.6, 385.0], [31.7, 385.0], [31.8, 385.0], [31.9, 385.0], [32.0, 386.0], [32.1, 386.0], [32.2, 386.0], [32.3, 386.0], [32.4, 386.0], [32.5, 386.0], [32.6, 386.0], [32.7, 387.0], [32.8, 387.0], [32.9, 387.0], [33.0, 387.0], [33.1, 387.0], [33.2, 387.0], [33.3, 387.0], [33.4, 388.0], [33.5, 388.0], [33.6, 388.0], [33.7, 388.0], [33.8, 388.0], [33.9, 388.0], [34.0, 389.0], [34.1, 389.0], [34.2, 389.0], [34.3, 389.0], [34.4, 389.0], [34.5, 390.0], [34.6, 390.0], [34.7, 390.0], [34.8, 390.0], [34.9, 390.0], [35.0, 391.0], [35.1, 391.0], [35.2, 391.0], [35.3, 391.0], [35.4, 391.0], [35.5, 392.0], [35.6, 392.0], [35.7, 392.0], [35.8, 392.0], [35.9, 392.0], [36.0, 392.0], [36.1, 392.0], [36.2, 393.0], [36.3, 393.0], [36.4, 393.0], [36.5, 393.0], [36.6, 393.0], [36.7, 393.0], [36.8, 394.0], [36.9, 394.0], [37.0, 394.0], [37.1, 394.0], [37.2, 395.0], [37.3, 395.0], [37.4, 395.0], [37.5, 395.0], [37.6, 395.0], [37.7, 396.0], [37.8, 396.0], [37.9, 396.0], [38.0, 396.0], [38.1, 396.0], [38.2, 396.0], [38.3, 397.0], [38.4, 397.0], [38.5, 397.0], [38.6, 397.0], [38.7, 397.0], [38.8, 398.0], [38.9, 398.0], [39.0, 398.0], [39.1, 398.0], [39.2, 398.0], [39.3, 399.0], [39.4, 399.0], [39.5, 399.0], [39.6, 399.0], [39.7, 399.0], [39.8, 399.0], [39.9, 400.0], [40.0, 400.0], [40.1, 400.0], [40.2, 400.0], [40.3, 400.0], [40.4, 400.0], [40.5, 401.0], [40.6, 401.0], [40.7, 401.0], [40.8, 401.0], [40.9, 401.0], [41.0, 402.0], [41.1, 402.0], [41.2, 402.0], [41.3, 402.0], [41.4, 402.0], [41.5, 402.0], [41.6, 403.0], [41.7, 403.0], [41.8, 403.0], [41.9, 403.0], [42.0, 403.0], [42.1, 403.0], [42.2, 404.0], [42.3, 404.0], [42.4, 404.0], [42.5, 404.0], [42.6, 404.0], [42.7, 404.0], [42.8, 405.0], [42.9, 405.0], [43.0, 405.0], [43.1, 405.0], [43.2, 405.0], [43.3, 405.0], [43.4, 406.0], [43.5, 406.0], [43.6, 406.0], [43.7, 406.0], [43.8, 406.0], [43.9, 406.0], [44.0, 407.0], [44.1, 407.0], [44.2, 407.0], [44.3, 407.0], [44.4, 407.0], [44.5, 407.0], [44.6, 408.0], [44.7, 408.0], [44.8, 408.0], [44.9, 408.0], [45.0, 408.0], [45.1, 409.0], [45.2, 409.0], [45.3, 409.0], [45.4, 409.0], [45.5, 410.0], [45.6, 410.0], [45.7, 410.0], [45.8, 410.0], [45.9, 410.0], [46.0, 410.0], [46.1, 411.0], [46.2, 411.0], [46.3, 411.0], [46.4, 411.0], [46.5, 411.0], [46.6, 412.0], [46.7, 412.0], [46.8, 412.0], [46.9, 412.0], [47.0, 413.0], [47.1, 413.0], [47.2, 413.0], [47.3, 413.0], [47.4, 413.0], [47.5, 414.0], [47.6, 414.0], [47.7, 414.0], [47.8, 414.0], [47.9, 415.0], [48.0, 415.0], [48.1, 415.0], [48.2, 415.0], [48.3, 416.0], [48.4, 416.0], [48.5, 416.0], [48.6, 416.0], [48.7, 417.0], [48.8, 417.0], [48.9, 417.0], [49.0, 418.0], [49.1, 418.0], [49.2, 418.0], [49.3, 418.0], [49.4, 418.0], [49.5, 419.0], [49.6, 419.0], [49.7, 419.0], [49.8, 419.0], [49.9, 419.0], [50.0, 420.0], [50.1, 420.0], [50.2, 420.0], [50.3, 420.0], [50.4, 421.0], [50.5, 421.0], [50.6, 421.0], [50.7, 421.0], [50.8, 422.0], [50.9, 422.0], [51.0, 422.0], [51.1, 422.0], [51.2, 423.0], [51.3, 423.0], [51.4, 423.0], [51.5, 423.0], [51.6, 424.0], [51.7, 424.0], [51.8, 424.0], [51.9, 424.0], [52.0, 424.0], [52.1, 425.0], [52.2, 425.0], [52.3, 425.0], [52.4, 425.0], [52.5, 426.0], [52.6, 426.0], [52.7, 426.0], [52.8, 426.0], [52.9, 427.0], [53.0, 427.0], [53.1, 427.0], [53.2, 428.0], [53.3, 428.0], [53.4, 428.0], [53.5, 428.0], [53.6, 429.0], [53.7, 429.0], [53.8, 429.0], [53.9, 429.0], [54.0, 429.0], [54.1, 429.0], [54.2, 430.0], [54.3, 430.0], [54.4, 430.0], [54.5, 430.0], [54.6, 431.0], [54.7, 431.0], [54.8, 431.0], [54.9, 432.0], [55.0, 432.0], [55.1, 432.0], [55.2, 433.0], [55.3, 433.0], [55.4, 433.0], [55.5, 433.0], [55.6, 434.0], [55.7, 434.0], [55.8, 434.0], [55.9, 434.0], [56.0, 435.0], [56.1, 435.0], [56.2, 435.0], [56.3, 435.0], [56.4, 435.0], [56.5, 436.0], [56.6, 436.0], [56.7, 436.0], [56.8, 437.0], [56.9, 437.0], [57.0, 437.0], [57.1, 437.0], [57.2, 438.0], [57.3, 438.0], [57.4, 438.0], [57.5, 438.0], [57.6, 438.0], [57.7, 439.0], [57.8, 439.0], [57.9, 439.0], [58.0, 439.0], [58.1, 440.0], [58.2, 440.0], [58.3, 440.0], [58.4, 440.0], [58.5, 440.0], [58.6, 441.0], [58.7, 441.0], [58.8, 441.0], [58.9, 441.0], [59.0, 442.0], [59.1, 442.0], [59.2, 442.0], [59.3, 443.0], [59.4, 443.0], [59.5, 443.0], [59.6, 443.0], [59.7, 444.0], [59.8, 444.0], [59.9, 444.0], [60.0, 445.0], [60.1, 445.0], [60.2, 445.0], [60.3, 446.0], [60.4, 446.0], [60.5, 447.0], [60.6, 447.0], [60.7, 447.0], [60.8, 447.0], [60.9, 448.0], [61.0, 448.0], [61.1, 448.0], [61.2, 448.0], [61.3, 449.0], [61.4, 449.0], [61.5, 449.0], [61.6, 450.0], [61.7, 450.0], [61.8, 450.0], [61.9, 450.0], [62.0, 450.0], [62.1, 451.0], [62.2, 451.0], [62.3, 452.0], [62.4, 452.0], [62.5, 452.0], [62.6, 453.0], [62.7, 453.0], [62.8, 453.0], [62.9, 454.0], [63.0, 454.0], [63.1, 454.0], [63.2, 455.0], [63.3, 455.0], [63.4, 456.0], [63.5, 456.0], [63.6, 457.0], [63.7, 457.0], [63.8, 457.0], [63.9, 458.0], [64.0, 458.0], [64.1, 458.0], [64.2, 459.0], [64.3, 459.0], [64.4, 459.0], [64.5, 460.0], [64.6, 460.0], [64.7, 461.0], [64.8, 461.0], [64.9, 461.0], [65.0, 461.0], [65.1, 462.0], [65.2, 462.0], [65.3, 463.0], [65.4, 463.0], [65.5, 463.0], [65.6, 464.0], [65.7, 464.0], [65.8, 465.0], [65.9, 465.0], [66.0, 465.0], [66.1, 466.0], [66.2, 466.0], [66.3, 467.0], [66.4, 467.0], [66.5, 467.0], [66.6, 468.0], [66.7, 468.0], [66.8, 468.0], [66.9, 469.0], [67.0, 469.0], [67.1, 469.0], [67.2, 469.0], [67.3, 470.0], [67.4, 470.0], [67.5, 471.0], [67.6, 471.0], [67.7, 471.0], [67.8, 472.0], [67.9, 472.0], [68.0, 473.0], [68.1, 473.0], [68.2, 473.0], [68.3, 474.0], [68.4, 474.0], [68.5, 474.0], [68.6, 474.0], [68.7, 475.0], [68.8, 475.0], [68.9, 476.0], [69.0, 476.0], [69.1, 476.0], [69.2, 476.0], [69.3, 477.0], [69.4, 477.0], [69.5, 478.0], [69.6, 478.0], [69.7, 478.0], [69.8, 478.0], [69.9, 479.0], [70.0, 479.0], [70.1, 479.0], [70.2, 479.0], [70.3, 480.0], [70.4, 480.0], [70.5, 480.0], [70.6, 481.0], [70.7, 481.0], [70.8, 481.0], [70.9, 481.0], [71.0, 482.0], [71.1, 482.0], [71.2, 483.0], [71.3, 483.0], [71.4, 484.0], [71.5, 484.0], [71.6, 484.0], [71.7, 485.0], [71.8, 485.0], [71.9, 485.0], [72.0, 485.0], [72.1, 486.0], [72.2, 486.0], [72.3, 486.0], [72.4, 487.0], [72.5, 487.0], [72.6, 487.0], [72.7, 488.0], [72.8, 488.0], [72.9, 489.0], [73.0, 489.0], [73.1, 489.0], [73.2, 490.0], [73.3, 490.0], [73.4, 491.0], [73.5, 491.0], [73.6, 491.0], [73.7, 492.0], [73.8, 492.0], [73.9, 493.0], [74.0, 493.0], [74.1, 493.0], [74.2, 494.0], [74.3, 494.0], [74.4, 494.0], [74.5, 495.0], [74.6, 495.0], [74.7, 495.0], [74.8, 496.0], [74.9, 496.0], [75.0, 496.0], [75.1, 497.0], [75.2, 497.0], [75.3, 497.0], [75.4, 498.0], [75.5, 498.0], [75.6, 499.0], [75.7, 499.0], [75.8, 500.0], [75.9, 500.0], [76.0, 501.0], [76.1, 501.0], [76.2, 501.0], [76.3, 502.0], [76.4, 502.0], [76.5, 503.0], [76.6, 503.0], [76.7, 504.0], [76.8, 504.0], [76.9, 505.0], [77.0, 505.0], [77.1, 506.0], [77.2, 506.0], [77.3, 506.0], [77.4, 506.0], [77.5, 507.0], [77.6, 507.0], [77.7, 508.0], [77.8, 508.0], [77.9, 508.0], [78.0, 509.0], [78.1, 509.0], [78.2, 510.0], [78.3, 510.0], [78.4, 510.0], [78.5, 511.0], [78.6, 511.0], [78.7, 511.0], [78.8, 512.0], [78.9, 512.0], [79.0, 513.0], [79.1, 513.0], [79.2, 513.0], [79.3, 514.0], [79.4, 514.0], [79.5, 515.0], [79.6, 515.0], [79.7, 515.0], [79.8, 516.0], [79.9, 516.0], [80.0, 517.0], [80.1, 517.0], [80.2, 518.0], [80.3, 518.0], [80.4, 518.0], [80.5, 519.0], [80.6, 519.0], [80.7, 519.0], [80.8, 520.0], [80.9, 520.0], [81.0, 520.0], [81.1, 521.0], [81.2, 521.0], [81.3, 521.0], [81.4, 522.0], [81.5, 522.0], [81.6, 523.0], [81.7, 523.0], [81.8, 523.0], [81.9, 524.0], [82.0, 524.0], [82.1, 525.0], [82.2, 525.0], [82.3, 526.0], [82.4, 526.0], [82.5, 527.0], [82.6, 527.0], [82.7, 527.0], [82.8, 528.0], [82.9, 528.0], [83.0, 529.0], [83.1, 529.0], [83.2, 530.0], [83.3, 530.0], [83.4, 531.0], [83.5, 532.0], [83.6, 533.0], [83.7, 533.0], [83.8, 533.0], [83.9, 534.0], [84.0, 534.0], [84.1, 535.0], [84.2, 536.0], [84.3, 536.0], [84.4, 537.0], [84.5, 537.0], [84.6, 538.0], [84.7, 538.0], [84.8, 539.0], [84.9, 539.0], [85.0, 539.0], [85.1, 540.0], [85.2, 541.0], [85.3, 541.0], [85.4, 542.0], [85.5, 542.0], [85.6, 543.0], [85.7, 544.0], [85.8, 544.0], [85.9, 545.0], [86.0, 545.0], [86.1, 546.0], [86.2, 547.0], [86.3, 548.0], [86.4, 548.0], [86.5, 549.0], [86.6, 550.0], [86.7, 550.0], [86.8, 551.0], [86.9, 551.0], [87.0, 552.0], [87.1, 553.0], [87.2, 553.0], [87.3, 554.0], [87.4, 554.0], [87.5, 555.0], [87.6, 556.0], [87.7, 556.0], [87.8, 557.0], [87.9, 557.0], [88.0, 558.0], [88.1, 558.0], [88.2, 559.0], [88.3, 560.0], [88.4, 561.0], [88.5, 561.0], [88.6, 562.0], [88.7, 562.0], [88.8, 563.0], [88.9, 564.0], [89.0, 564.0], [89.1, 565.0], [89.2, 566.0], [89.3, 566.0], [89.4, 567.0], [89.5, 567.0], [89.6, 568.0], [89.7, 570.0], [89.8, 570.0], [89.9, 571.0], [90.0, 572.0], [90.1, 572.0], [90.2, 573.0], [90.3, 574.0], [90.4, 575.0], [90.5, 576.0], [90.6, 577.0], [90.7, 578.0], [90.8, 580.0], [90.9, 581.0], [91.0, 582.0], [91.1, 583.0], [91.2, 584.0], [91.3, 585.0], [91.4, 585.0], [91.5, 586.0], [91.6, 587.0], [91.7, 589.0], [91.8, 590.0], [91.9, 591.0], [92.0, 591.0], [92.1, 593.0], [92.2, 593.0], [92.3, 595.0], [92.4, 596.0], [92.5, 597.0], [92.6, 598.0], [92.7, 599.0], [92.8, 600.0], [92.9, 602.0], [93.0, 606.0], [93.1, 610.0], [93.2, 613.0], [93.3, 614.0], [93.4, 617.0], [93.5, 620.0], [93.6, 623.0], [93.7, 625.0], [93.8, 627.0], [93.9, 630.0], [94.0, 632.0], [94.1, 633.0], [94.2, 637.0], [94.3, 640.0], [94.4, 642.0], [94.5, 643.0], [94.6, 644.0], [94.7, 647.0], [94.8, 649.0], [94.9, 652.0], [95.0, 655.0], [95.1, 658.0], [95.2, 662.0], [95.3, 664.0], [95.4, 666.0], [95.5, 668.0], [95.6, 671.0], [95.7, 674.0], [95.8, 676.0], [95.9, 678.0], [96.0, 680.0], [96.1, 683.0], [96.2, 684.0], [96.3, 687.0], [96.4, 692.0], [96.5, 696.0], [96.6, 699.0], [96.7, 704.0], [96.8, 710.0], [96.9, 714.0], [97.0, 717.0], [97.1, 721.0], [97.2, 724.0], [97.3, 726.0], [97.4, 731.0], [97.5, 735.0], [97.6, 740.0], [97.7, 743.0], [97.8, 748.0], [97.9, 754.0], [98.0, 757.0], [98.1, 760.0], [98.2, 765.0], [98.3, 769.0], [98.4, 775.0], [98.5, 780.0], [98.6, 790.0], [98.7, 799.0], [98.8, 810.0], [98.9, 823.0], [99.0, 834.0], [99.1, 841.0], [99.2, 850.0], [99.3, 857.0], [99.4, 864.0], [99.5, 868.0], [99.6, 874.0], [99.7, 907.0], [99.8, 1009.0], [99.9, 1699.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 100.0, "maxY": 4843.0, "series": [{"data": [[2100.0, 1.0], [600.0, 499.0], [700.0, 269.0], [2700.0, 1.0], [800.0, 126.0], [3300.0, 1.0], [200.0, 140.0], [3500.0, 2.0], [900.0, 14.0], [3600.0, 1.0], [3800.0, 1.0], [3900.0, 2.0], [1000.0, 5.0], [4000.0, 1.0], [1100.0, 2.0], [300.0, 4843.0], [1200.0, 2.0], [1400.0, 3.0], [1600.0, 3.0], [100.0, 140.0], [400.0, 4611.0], [1900.0, 2.0], [500.0, 2179.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 4000.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 15.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 9764.0, "series": [{"data": [[0.0, 9764.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 3069.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 15.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 46.38938053097346, "minX": 1.79684988E12, "maxY": 50.0, "series": [{"data": [[1.79684994E12, 50.0], [1.79685E12, 46.38938053097346], [1.79684988E12, 48.80830039525696]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 170.2571428571428, "minX": 1.0, "maxY": 2134.333333333333, "series": [{"data": [[2.0, 419.0], [3.0, 422.0], [4.0, 439.0], [5.0, 410.0], [6.0, 408.0], [7.0, 416.0], [8.0, 433.0], [9.0, 442.0], [10.0, 1009.0], [11.0, 458.5], [12.0, 469.0], [13.0, 746.5], [14.0, 593.0], [15.0, 559.0], [16.0, 458.0], [17.0, 931.0], [18.0, 554.5], [19.0, 940.5], [20.0, 468.0], [21.0, 993.0], [22.0, 717.0], [23.0, 1603.0], [24.0, 2134.333333333333], [25.0, 1538.9166666666667], [26.0, 626.1304347826085], [27.0, 292.9], [28.0, 517.0952380952382], [29.0, 215.39473684210526], [30.0, 170.2571428571428], [31.0, 196.37931034482762], [32.0, 200.1351351351351], [33.0, 234.53846153846152], [34.0, 415.1818181818182], [35.0, 432.14285714285705], [36.0, 294.38095238095235], [37.0, 371.6666666666667], [38.0, 508.50000000000006], [39.0, 403.0], [40.0, 414.8], [41.0, 469.7857142857143], [42.0, 574.2380952380953], [43.0, 511.5], [44.0, 551.0000000000001], [45.0, 577.625], [46.0, 704.090909090909], [47.0, 544.5882352941176], [48.0, 368.83333333333337], [49.0, 454.2857142857142], [50.0, 447.2464840256883], [1.0, 422.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[49.341531755915646, 447.60616438356374]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 988.75, "minX": 1.79684988E12, "maxY": 878524.75, "series": [{"data": [[1.79684994E12, 878524.75], [1.79685E12, 46268.333333333336], [1.79684988E12, 828710.9166666666]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684994E12, 18774.583333333332], [1.79685E12, 988.75], [1.79684988E12, 17710.0]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 425.1021080368915, "minX": 1.79684988E12, "maxY": 488.6194690265487, "series": [{"data": [[1.79684994E12, 466.6742271244365], [1.79685E12, 488.6194690265487], [1.79684988E12, 425.1021080368915]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 425.06637022397894, "minX": 1.79684988E12, "maxY": 488.60176991150416, "series": [{"data": [[1.79684994E12, 466.6604008078299], [1.79685E12, 488.60176991150416], [1.79684988E12, 425.06637022397894]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79684988E12, "maxY": 4.994071146245076, "series": [{"data": [[1.79684994E12, 1.9826005903371187], [1.79685E12, 0.0], [1.79684988E12, 4.994071146245076]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 121.0, "minX": 1.79684988E12, "maxY": 4038.0, "series": [{"data": [[1.79684994E12, 889.0], [1.79685E12, 849.0], [1.79684988E12, 4038.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684994E12, 586.0], [1.79685E12, 726.0], [1.79684988E12, 544.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684994E12, 778.6199999999999], [1.79685E12, 846.2], [1.79684988E12, 851.2699999999995]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684994E12, 663.0], [1.79685E12, 808.0], [1.79684988E12, 613.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684994E12, 269.0], [1.79685E12, 335.0], [1.79684988E12, 121.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684994E12, 447.0], [1.79685E12, 461.0], [1.79684988E12, 394.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 174.5, "minX": 1.0, "maxY": 1406.0, "series": [{"data": [[2.0, 849.0], [5.0, 1406.0], [31.0, 786.0], [36.0, 461.0], [59.0, 839.5], [65.0, 732.0], [68.0, 598.0], [75.0, 489.0], [79.0, 740.0], [82.0, 539.5], [83.0, 591.0], [86.0, 462.0], [85.0, 727.0], [91.0, 548.0], [94.0, 530.5], [93.0, 586.0], [95.0, 530.0], [99.0, 501.0], [96.0, 501.0], [98.0, 361.5], [100.0, 478.0], [102.0, 479.5], [103.0, 434.5], [105.0, 420.5], [106.0, 456.5], [104.0, 487.0], [107.0, 481.0], [111.0, 426.0], [110.0, 425.5], [108.0, 449.5], [109.0, 429.0], [112.0, 425.5], [114.0, 428.0], [113.0, 445.5], [115.0, 455.0], [117.0, 410.0], [119.0, 401.0], [116.0, 418.0], [118.0, 421.0], [122.0, 410.0], [120.0, 405.0], [123.0, 393.0], [121.0, 385.0], [124.0, 395.5], [126.0, 389.0], [127.0, 370.0], [125.0, 400.0], [128.0, 388.0], [133.0, 376.0], [129.0, 388.0], [134.0, 400.0], [130.0, 379.0], [135.0, 379.0], [132.0, 347.5], [136.0, 174.5], [142.0, 342.5], [138.0, 368.0], [137.0, 360.0], [150.0, 336.5], [1.0, 1009.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 150.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 174.0, "minX": 1.0, "maxY": 1406.0, "series": [{"data": [[2.0, 849.0], [5.0, 1406.0], [31.0, 786.0], [36.0, 461.0], [59.0, 839.5], [65.0, 732.0], [68.0, 598.0], [75.0, 489.0], [79.0, 740.0], [82.0, 539.5], [83.0, 591.0], [86.0, 462.0], [85.0, 727.0], [91.0, 548.0], [94.0, 530.5], [93.0, 586.0], [95.0, 530.0], [99.0, 500.5], [96.0, 501.0], [98.0, 361.5], [100.0, 478.0], [102.0, 479.5], [103.0, 434.5], [105.0, 420.5], [106.0, 456.5], [104.0, 487.0], [107.0, 481.0], [111.0, 426.0], [110.0, 425.5], [108.0, 449.5], [109.0, 429.0], [112.0, 425.5], [114.0, 428.0], [113.0, 445.5], [115.0, 455.0], [117.0, 410.0], [119.0, 401.0], [116.0, 418.0], [118.0, 421.0], [122.0, 410.0], [120.0, 405.0], [123.0, 393.0], [121.0, 385.0], [124.0, 395.5], [126.0, 389.0], [127.0, 370.0], [125.0, 400.0], [128.0, 388.0], [133.0, 376.0], [129.0, 388.0], [134.0, 400.0], [130.0, 379.0], [135.0, 379.0], [132.0, 347.5], [136.0, 174.0], [142.0, 342.5], [138.0, 368.0], [137.0, 360.0], [150.0, 336.5], [1.0, 997.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 150.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 4.816666666666666, "minX": 1.79684988E12, "maxY": 107.28333333333333, "series": [{"data": [[1.79684994E12, 107.28333333333333], [1.79685E12, 4.816666666666666], [1.79684988E12, 102.03333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 5.65, "minX": 1.79684988E12, "maxY": 107.28333333333333, "series": [{"data": [[1.79684994E12, 107.28333333333333], [1.79685E12, 5.65], [1.79684988E12, 101.2]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 5.65, "minX": 1.79684988E12, "maxY": 107.28333333333333, "series": [{"data": [[1.79684994E12, 107.28333333333333], [1.79685E12, 5.65], [1.79684988E12, 101.2]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 5.65, "minX": 1.79684988E12, "maxY": 107.28333333333333, "series": [{"data": [[1.79684994E12, 107.28333333333333], [1.79685E12, 5.65], [1.79684988E12, 101.2]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685E12, "title": "Total Transactions Per Second"}},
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

