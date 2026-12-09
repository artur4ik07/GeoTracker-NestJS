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
        data: {"result": {"minY": 16.0, "minX": 0.0, "maxY": 1070.0, "series": [{"data": [[0.0, 16.0], [0.1, 26.0], [0.2, 33.0], [0.3, 36.0], [0.4, 53.0], [0.5, 67.0], [0.6, 76.0], [0.7, 82.0], [0.8, 89.0], [0.9, 93.0], [1.0, 96.0], [1.1, 99.0], [1.2, 103.0], [1.3, 108.0], [1.4, 114.0], [1.5, 121.0], [1.6, 125.0], [1.7, 132.0], [1.8, 136.0], [1.9, 143.0], [2.0, 151.0], [2.1, 159.0], [2.2, 165.0], [2.3, 176.0], [2.4, 181.0], [2.5, 186.0], [2.6, 192.0], [2.7, 196.0], [2.8, 202.0], [2.9, 213.0], [3.0, 218.0], [3.1, 230.0], [3.2, 242.0], [3.3, 246.0], [3.4, 249.0], [3.5, 252.0], [3.6, 254.0], [3.7, 258.0], [3.8, 263.0], [3.9, 266.0], [4.0, 271.0], [4.1, 282.0], [4.2, 286.0], [4.3, 288.0], [4.4, 290.0], [4.5, 292.0], [4.6, 293.0], [4.7, 295.0], [4.8, 296.0], [4.9, 298.0], [5.0, 299.0], [5.1, 300.0], [5.2, 302.0], [5.3, 303.0], [5.4, 303.0], [5.5, 305.0], [5.6, 305.0], [5.7, 306.0], [5.8, 308.0], [5.9, 308.0], [6.0, 310.0], [6.1, 311.0], [6.2, 311.0], [6.3, 312.0], [6.4, 313.0], [6.5, 314.0], [6.6, 314.0], [6.7, 315.0], [6.8, 316.0], [6.9, 316.0], [7.0, 317.0], [7.1, 318.0], [7.2, 318.0], [7.3, 319.0], [7.4, 319.0], [7.5, 320.0], [7.6, 320.0], [7.7, 321.0], [7.8, 321.0], [7.9, 322.0], [8.0, 322.0], [8.1, 323.0], [8.2, 323.0], [8.3, 324.0], [8.4, 324.0], [8.5, 325.0], [8.6, 325.0], [8.7, 326.0], [8.8, 326.0], [8.9, 326.0], [9.0, 327.0], [9.1, 327.0], [9.2, 328.0], [9.3, 328.0], [9.4, 329.0], [9.5, 329.0], [9.6, 329.0], [9.7, 330.0], [9.8, 330.0], [9.9, 330.0], [10.0, 331.0], [10.1, 331.0], [10.2, 331.0], [10.3, 331.0], [10.4, 332.0], [10.5, 332.0], [10.6, 332.0], [10.7, 333.0], [10.8, 333.0], [10.9, 333.0], [11.0, 333.0], [11.1, 334.0], [11.2, 334.0], [11.3, 334.0], [11.4, 335.0], [11.5, 335.0], [11.6, 335.0], [11.7, 336.0], [11.8, 336.0], [11.9, 336.0], [12.0, 337.0], [12.1, 337.0], [12.2, 337.0], [12.3, 338.0], [12.4, 338.0], [12.5, 338.0], [12.6, 339.0], [12.7, 339.0], [12.8, 339.0], [12.9, 340.0], [13.0, 340.0], [13.1, 340.0], [13.2, 341.0], [13.3, 341.0], [13.4, 342.0], [13.5, 342.0], [13.6, 342.0], [13.7, 343.0], [13.8, 343.0], [13.9, 343.0], [14.0, 344.0], [14.1, 344.0], [14.2, 344.0], [14.3, 344.0], [14.4, 345.0], [14.5, 345.0], [14.6, 345.0], [14.7, 345.0], [14.8, 345.0], [14.9, 346.0], [15.0, 346.0], [15.1, 346.0], [15.2, 346.0], [15.3, 346.0], [15.4, 347.0], [15.5, 347.0], [15.6, 347.0], [15.7, 347.0], [15.8, 348.0], [15.9, 348.0], [16.0, 348.0], [16.1, 349.0], [16.2, 349.0], [16.3, 349.0], [16.4, 349.0], [16.5, 350.0], [16.6, 350.0], [16.7, 350.0], [16.8, 350.0], [16.9, 350.0], [17.0, 351.0], [17.1, 351.0], [17.2, 351.0], [17.3, 351.0], [17.4, 352.0], [17.5, 352.0], [17.6, 352.0], [17.7, 352.0], [17.8, 353.0], [17.9, 353.0], [18.0, 353.0], [18.1, 353.0], [18.2, 353.0], [18.3, 354.0], [18.4, 354.0], [18.5, 354.0], [18.6, 354.0], [18.7, 354.0], [18.8, 355.0], [18.9, 355.0], [19.0, 355.0], [19.1, 355.0], [19.2, 355.0], [19.3, 355.0], [19.4, 356.0], [19.5, 356.0], [19.6, 356.0], [19.7, 356.0], [19.8, 356.0], [19.9, 357.0], [20.0, 357.0], [20.1, 357.0], [20.2, 357.0], [20.3, 357.0], [20.4, 357.0], [20.5, 358.0], [20.6, 358.0], [20.7, 358.0], [20.8, 358.0], [20.9, 358.0], [21.0, 359.0], [21.1, 359.0], [21.2, 359.0], [21.3, 359.0], [21.4, 359.0], [21.5, 359.0], [21.6, 360.0], [21.7, 360.0], [21.8, 360.0], [21.9, 360.0], [22.0, 360.0], [22.1, 361.0], [22.2, 361.0], [22.3, 361.0], [22.4, 361.0], [22.5, 361.0], [22.6, 361.0], [22.7, 362.0], [22.8, 362.0], [22.9, 362.0], [23.0, 362.0], [23.1, 362.0], [23.2, 363.0], [23.3, 363.0], [23.4, 363.0], [23.5, 363.0], [23.6, 363.0], [23.7, 364.0], [23.8, 364.0], [23.9, 364.0], [24.0, 364.0], [24.1, 364.0], [24.2, 364.0], [24.3, 365.0], [24.4, 365.0], [24.5, 365.0], [24.6, 365.0], [24.7, 365.0], [24.8, 366.0], [24.9, 366.0], [25.0, 366.0], [25.1, 366.0], [25.2, 366.0], [25.3, 366.0], [25.4, 366.0], [25.5, 367.0], [25.6, 367.0], [25.7, 367.0], [25.8, 367.0], [25.9, 367.0], [26.0, 368.0], [26.1, 368.0], [26.2, 368.0], [26.3, 368.0], [26.4, 368.0], [26.5, 368.0], [26.6, 369.0], [26.7, 369.0], [26.8, 369.0], [26.9, 369.0], [27.0, 369.0], [27.1, 369.0], [27.2, 370.0], [27.3, 370.0], [27.4, 370.0], [27.5, 370.0], [27.6, 370.0], [27.7, 370.0], [27.8, 370.0], [27.9, 371.0], [28.0, 371.0], [28.1, 371.0], [28.2, 371.0], [28.3, 371.0], [28.4, 371.0], [28.5, 372.0], [28.6, 372.0], [28.7, 372.0], [28.8, 372.0], [28.9, 372.0], [29.0, 372.0], [29.1, 373.0], [29.2, 373.0], [29.3, 373.0], [29.4, 373.0], [29.5, 373.0], [29.6, 373.0], [29.7, 374.0], [29.8, 374.0], [29.9, 374.0], [30.0, 374.0], [30.1, 374.0], [30.2, 374.0], [30.3, 375.0], [30.4, 375.0], [30.5, 375.0], [30.6, 375.0], [30.7, 375.0], [30.8, 376.0], [30.9, 376.0], [31.0, 376.0], [31.1, 376.0], [31.2, 376.0], [31.3, 377.0], [31.4, 377.0], [31.5, 377.0], [31.6, 377.0], [31.7, 377.0], [31.8, 377.0], [31.9, 378.0], [32.0, 378.0], [32.1, 378.0], [32.2, 378.0], [32.3, 378.0], [32.4, 378.0], [32.5, 379.0], [32.6, 379.0], [32.7, 379.0], [32.8, 379.0], [32.9, 379.0], [33.0, 379.0], [33.1, 380.0], [33.2, 380.0], [33.3, 380.0], [33.4, 380.0], [33.5, 380.0], [33.6, 380.0], [33.7, 380.0], [33.8, 381.0], [33.9, 381.0], [34.0, 381.0], [34.1, 381.0], [34.2, 381.0], [34.3, 381.0], [34.4, 382.0], [34.5, 382.0], [34.6, 382.0], [34.7, 382.0], [34.8, 382.0], [34.9, 383.0], [35.0, 383.0], [35.1, 383.0], [35.2, 383.0], [35.3, 383.0], [35.4, 383.0], [35.5, 384.0], [35.6, 384.0], [35.7, 384.0], [35.8, 384.0], [35.9, 384.0], [36.0, 384.0], [36.1, 385.0], [36.2, 385.0], [36.3, 385.0], [36.4, 385.0], [36.5, 385.0], [36.6, 386.0], [36.7, 386.0], [36.8, 386.0], [36.9, 386.0], [37.0, 387.0], [37.1, 387.0], [37.2, 387.0], [37.3, 387.0], [37.4, 387.0], [37.5, 388.0], [37.6, 388.0], [37.7, 388.0], [37.8, 388.0], [37.9, 388.0], [38.0, 389.0], [38.1, 389.0], [38.2, 389.0], [38.3, 389.0], [38.4, 389.0], [38.5, 390.0], [38.6, 390.0], [38.7, 390.0], [38.8, 390.0], [38.9, 390.0], [39.0, 391.0], [39.1, 391.0], [39.2, 391.0], [39.3, 391.0], [39.4, 391.0], [39.5, 392.0], [39.6, 392.0], [39.7, 392.0], [39.8, 392.0], [39.9, 392.0], [40.0, 393.0], [40.1, 393.0], [40.2, 393.0], [40.3, 393.0], [40.4, 394.0], [40.5, 394.0], [40.6, 394.0], [40.7, 394.0], [40.8, 394.0], [40.9, 395.0], [41.0, 395.0], [41.1, 395.0], [41.2, 395.0], [41.3, 395.0], [41.4, 396.0], [41.5, 396.0], [41.6, 396.0], [41.7, 396.0], [41.8, 396.0], [41.9, 397.0], [42.0, 397.0], [42.1, 397.0], [42.2, 397.0], [42.3, 398.0], [42.4, 398.0], [42.5, 398.0], [42.6, 398.0], [42.7, 398.0], [42.8, 399.0], [42.9, 399.0], [43.0, 399.0], [43.1, 399.0], [43.2, 399.0], [43.3, 400.0], [43.4, 400.0], [43.5, 400.0], [43.6, 401.0], [43.7, 401.0], [43.8, 401.0], [43.9, 401.0], [44.0, 402.0], [44.1, 402.0], [44.2, 402.0], [44.3, 402.0], [44.4, 403.0], [44.5, 403.0], [44.6, 403.0], [44.7, 404.0], [44.8, 404.0], [44.9, 404.0], [45.0, 405.0], [45.1, 405.0], [45.2, 405.0], [45.3, 406.0], [45.4, 406.0], [45.5, 406.0], [45.6, 407.0], [45.7, 407.0], [45.8, 407.0], [45.9, 408.0], [46.0, 408.0], [46.1, 408.0], [46.2, 409.0], [46.3, 409.0], [46.4, 409.0], [46.5, 409.0], [46.6, 410.0], [46.7, 410.0], [46.8, 410.0], [46.9, 411.0], [47.0, 411.0], [47.1, 411.0], [47.2, 411.0], [47.3, 412.0], [47.4, 412.0], [47.5, 412.0], [47.6, 413.0], [47.7, 413.0], [47.8, 413.0], [47.9, 414.0], [48.0, 414.0], [48.1, 414.0], [48.2, 415.0], [48.3, 415.0], [48.4, 415.0], [48.5, 416.0], [48.6, 416.0], [48.7, 417.0], [48.8, 417.0], [48.9, 417.0], [49.0, 418.0], [49.1, 418.0], [49.2, 418.0], [49.3, 418.0], [49.4, 419.0], [49.5, 419.0], [49.6, 419.0], [49.7, 420.0], [49.8, 420.0], [49.9, 420.0], [50.0, 421.0], [50.1, 421.0], [50.2, 421.0], [50.3, 422.0], [50.4, 422.0], [50.5, 422.0], [50.6, 422.0], [50.7, 423.0], [50.8, 423.0], [50.9, 423.0], [51.0, 424.0], [51.1, 424.0], [51.2, 425.0], [51.3, 425.0], [51.4, 426.0], [51.5, 426.0], [51.6, 427.0], [51.7, 427.0], [51.8, 427.0], [51.9, 428.0], [52.0, 429.0], [52.1, 429.0], [52.2, 430.0], [52.3, 430.0], [52.4, 431.0], [52.5, 431.0], [52.6, 432.0], [52.7, 432.0], [52.8, 433.0], [52.9, 433.0], [53.0, 434.0], [53.1, 434.0], [53.2, 434.0], [53.3, 435.0], [53.4, 435.0], [53.5, 436.0], [53.6, 436.0], [53.7, 437.0], [53.8, 437.0], [53.9, 438.0], [54.0, 438.0], [54.1, 438.0], [54.2, 439.0], [54.3, 439.0], [54.4, 440.0], [54.5, 440.0], [54.6, 441.0], [54.7, 441.0], [54.8, 441.0], [54.9, 442.0], [55.0, 442.0], [55.1, 443.0], [55.2, 443.0], [55.3, 444.0], [55.4, 445.0], [55.5, 445.0], [55.6, 446.0], [55.7, 446.0], [55.8, 447.0], [55.9, 447.0], [56.0, 448.0], [56.1, 448.0], [56.2, 449.0], [56.3, 449.0], [56.4, 450.0], [56.5, 450.0], [56.6, 451.0], [56.7, 451.0], [56.8, 452.0], [56.9, 452.0], [57.0, 453.0], [57.1, 454.0], [57.2, 454.0], [57.3, 455.0], [57.4, 455.0], [57.5, 456.0], [57.6, 457.0], [57.7, 457.0], [57.8, 457.0], [57.9, 458.0], [58.0, 458.0], [58.1, 459.0], [58.2, 460.0], [58.3, 460.0], [58.4, 461.0], [58.5, 461.0], [58.6, 462.0], [58.7, 462.0], [58.8, 463.0], [58.9, 463.0], [59.0, 463.0], [59.1, 464.0], [59.2, 464.0], [59.3, 465.0], [59.4, 465.0], [59.5, 466.0], [59.6, 466.0], [59.7, 466.0], [59.8, 467.0], [59.9, 467.0], [60.0, 468.0], [60.1, 468.0], [60.2, 469.0], [60.3, 469.0], [60.4, 470.0], [60.5, 470.0], [60.6, 470.0], [60.7, 471.0], [60.8, 471.0], [60.9, 472.0], [61.0, 472.0], [61.1, 473.0], [61.2, 473.0], [61.3, 473.0], [61.4, 474.0], [61.5, 474.0], [61.6, 474.0], [61.7, 475.0], [61.8, 475.0], [61.9, 476.0], [62.0, 476.0], [62.1, 477.0], [62.2, 477.0], [62.3, 477.0], [62.4, 478.0], [62.5, 478.0], [62.6, 478.0], [62.7, 479.0], [62.8, 479.0], [62.9, 480.0], [63.0, 480.0], [63.1, 480.0], [63.2, 481.0], [63.3, 481.0], [63.4, 482.0], [63.5, 482.0], [63.6, 483.0], [63.7, 483.0], [63.8, 484.0], [63.9, 484.0], [64.0, 484.0], [64.1, 485.0], [64.2, 485.0], [64.3, 486.0], [64.4, 486.0], [64.5, 486.0], [64.6, 487.0], [64.7, 487.0], [64.8, 487.0], [64.9, 488.0], [65.0, 489.0], [65.1, 489.0], [65.2, 490.0], [65.3, 490.0], [65.4, 491.0], [65.5, 491.0], [65.6, 492.0], [65.7, 492.0], [65.8, 493.0], [65.9, 493.0], [66.0, 494.0], [66.1, 494.0], [66.2, 495.0], [66.3, 495.0], [66.4, 495.0], [66.5, 496.0], [66.6, 496.0], [66.7, 497.0], [66.8, 498.0], [66.9, 498.0], [67.0, 499.0], [67.1, 499.0], [67.2, 499.0], [67.3, 499.0], [67.4, 500.0], [67.5, 500.0], [67.6, 501.0], [67.7, 501.0], [67.8, 502.0], [67.9, 502.0], [68.0, 503.0], [68.1, 503.0], [68.2, 504.0], [68.3, 504.0], [68.4, 504.0], [68.5, 505.0], [68.6, 505.0], [68.7, 506.0], [68.8, 507.0], [68.9, 507.0], [69.0, 507.0], [69.1, 508.0], [69.2, 508.0], [69.3, 509.0], [69.4, 509.0], [69.5, 509.0], [69.6, 510.0], [69.7, 510.0], [69.8, 510.0], [69.9, 510.0], [70.0, 511.0], [70.1, 511.0], [70.2, 512.0], [70.3, 512.0], [70.4, 512.0], [70.5, 513.0], [70.6, 513.0], [70.7, 514.0], [70.8, 514.0], [70.9, 515.0], [71.0, 515.0], [71.1, 516.0], [71.2, 516.0], [71.3, 516.0], [71.4, 517.0], [71.5, 517.0], [71.6, 517.0], [71.7, 518.0], [71.8, 518.0], [71.9, 519.0], [72.0, 519.0], [72.1, 520.0], [72.2, 520.0], [72.3, 521.0], [72.4, 521.0], [72.5, 522.0], [72.6, 522.0], [72.7, 522.0], [72.8, 523.0], [72.9, 523.0], [73.0, 524.0], [73.1, 525.0], [73.2, 525.0], [73.3, 525.0], [73.4, 526.0], [73.5, 527.0], [73.6, 527.0], [73.7, 527.0], [73.8, 528.0], [73.9, 528.0], [74.0, 529.0], [74.1, 529.0], [74.2, 530.0], [74.3, 530.0], [74.4, 531.0], [74.5, 531.0], [74.6, 531.0], [74.7, 532.0], [74.8, 532.0], [74.9, 533.0], [75.0, 533.0], [75.1, 534.0], [75.2, 534.0], [75.3, 534.0], [75.4, 535.0], [75.5, 536.0], [75.6, 536.0], [75.7, 536.0], [75.8, 537.0], [75.9, 537.0], [76.0, 537.0], [76.1, 538.0], [76.2, 539.0], [76.3, 539.0], [76.4, 540.0], [76.5, 541.0], [76.6, 541.0], [76.7, 541.0], [76.8, 542.0], [76.9, 542.0], [77.0, 543.0], [77.1, 543.0], [77.2, 544.0], [77.3, 545.0], [77.4, 546.0], [77.5, 546.0], [77.6, 547.0], [77.7, 547.0], [77.8, 548.0], [77.9, 548.0], [78.0, 548.0], [78.1, 549.0], [78.2, 549.0], [78.3, 549.0], [78.4, 550.0], [78.5, 550.0], [78.6, 550.0], [78.7, 551.0], [78.8, 551.0], [78.9, 551.0], [79.0, 552.0], [79.1, 552.0], [79.2, 552.0], [79.3, 553.0], [79.4, 553.0], [79.5, 554.0], [79.6, 554.0], [79.7, 555.0], [79.8, 555.0], [79.9, 555.0], [80.0, 556.0], [80.1, 556.0], [80.2, 556.0], [80.3, 557.0], [80.4, 557.0], [80.5, 558.0], [80.6, 558.0], [80.7, 559.0], [80.8, 559.0], [80.9, 560.0], [81.0, 560.0], [81.1, 561.0], [81.2, 561.0], [81.3, 561.0], [81.4, 562.0], [81.5, 563.0], [81.6, 563.0], [81.7, 564.0], [81.8, 565.0], [81.9, 565.0], [82.0, 566.0], [82.1, 566.0], [82.2, 567.0], [82.3, 568.0], [82.4, 568.0], [82.5, 569.0], [82.6, 569.0], [82.7, 570.0], [82.8, 570.0], [82.9, 571.0], [83.0, 571.0], [83.1, 572.0], [83.2, 573.0], [83.3, 573.0], [83.4, 574.0], [83.5, 575.0], [83.6, 576.0], [83.7, 577.0], [83.8, 578.0], [83.9, 579.0], [84.0, 579.0], [84.1, 581.0], [84.2, 582.0], [84.3, 583.0], [84.4, 583.0], [84.5, 584.0], [84.6, 585.0], [84.7, 586.0], [84.8, 587.0], [84.9, 588.0], [85.0, 589.0], [85.1, 590.0], [85.2, 591.0], [85.3, 591.0], [85.4, 592.0], [85.5, 593.0], [85.6, 594.0], [85.7, 595.0], [85.8, 596.0], [85.9, 597.0], [86.0, 598.0], [86.1, 599.0], [86.2, 600.0], [86.3, 601.0], [86.4, 602.0], [86.5, 603.0], [86.6, 604.0], [86.7, 605.0], [86.8, 606.0], [86.9, 607.0], [87.0, 608.0], [87.1, 609.0], [87.2, 611.0], [87.3, 612.0], [87.4, 614.0], [87.5, 615.0], [87.6, 616.0], [87.7, 617.0], [87.8, 618.0], [87.9, 620.0], [88.0, 621.0], [88.1, 622.0], [88.2, 624.0], [88.3, 625.0], [88.4, 626.0], [88.5, 627.0], [88.6, 628.0], [88.7, 629.0], [88.8, 630.0], [88.9, 630.0], [89.0, 631.0], [89.1, 632.0], [89.2, 633.0], [89.3, 634.0], [89.4, 636.0], [89.5, 637.0], [89.6, 638.0], [89.7, 640.0], [89.8, 641.0], [89.9, 641.0], [90.0, 642.0], [90.1, 643.0], [90.2, 644.0], [90.3, 646.0], [90.4, 648.0], [90.5, 649.0], [90.6, 650.0], [90.7, 651.0], [90.8, 653.0], [90.9, 655.0], [91.0, 656.0], [91.1, 657.0], [91.2, 658.0], [91.3, 659.0], [91.4, 660.0], [91.5, 661.0], [91.6, 662.0], [91.7, 663.0], [91.8, 665.0], [91.9, 666.0], [92.0, 668.0], [92.1, 670.0], [92.2, 672.0], [92.3, 673.0], [92.4, 675.0], [92.5, 677.0], [92.6, 678.0], [92.7, 680.0], [92.8, 682.0], [92.9, 685.0], [93.0, 688.0], [93.1, 690.0], [93.2, 693.0], [93.3, 695.0], [93.4, 698.0], [93.5, 701.0], [93.6, 706.0], [93.7, 709.0], [93.8, 714.0], [93.9, 717.0], [94.0, 721.0], [94.1, 724.0], [94.2, 727.0], [94.3, 729.0], [94.4, 731.0], [94.5, 733.0], [94.6, 737.0], [94.7, 739.0], [94.8, 741.0], [94.9, 746.0], [95.0, 747.0], [95.1, 749.0], [95.2, 752.0], [95.3, 755.0], [95.4, 758.0], [95.5, 761.0], [95.6, 764.0], [95.7, 768.0], [95.8, 770.0], [95.9, 774.0], [96.0, 777.0], [96.1, 780.0], [96.2, 783.0], [96.3, 786.0], [96.4, 790.0], [96.5, 792.0], [96.6, 793.0], [96.7, 794.0], [96.8, 795.0], [96.9, 796.0], [97.0, 799.0], [97.1, 800.0], [97.2, 802.0], [97.3, 805.0], [97.4, 807.0], [97.5, 809.0], [97.6, 811.0], [97.7, 813.0], [97.8, 817.0], [97.9, 821.0], [98.0, 824.0], [98.1, 829.0], [98.2, 833.0], [98.3, 837.0], [98.4, 843.0], [98.5, 847.0], [98.6, 849.0], [98.7, 852.0], [98.8, 856.0], [98.9, 859.0], [99.0, 864.0], [99.1, 873.0], [99.2, 878.0], [99.3, 883.0], [99.4, 890.0], [99.5, 909.0], [99.6, 920.0], [99.7, 928.0], [99.8, 946.0], [99.9, 953.0], [100.0, 1070.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 4821.0, "series": [{"data": [[0.0, 139.0], [300.0, 4821.0], [600.0, 921.0], [700.0, 454.0], [400.0, 3048.0], [200.0, 288.0], [100.0, 210.0], [800.0, 303.0], [900.0, 67.0], [500.0, 2374.0], [1000.0, 2.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1000.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 4094.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 8533.0, "series": [{"data": [[0.0, 8533.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 4094.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 45.59771689497715, "minX": 1.79684472E12, "maxY": 50.0, "series": [{"data": [[1.79684478E12, 50.0], [1.79684472E12, 45.59771689497715], [1.79684484E12, 49.365284974093264]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684484E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 54.825, "minX": 1.0, "maxY": 911.0, "series": [{"data": [[2.0, 909.0], [3.0, 907.0], [4.0, 815.0], [5.0, 812.0], [6.0, 806.0], [7.0, 369.44444444444446], [8.0, 54.825], [9.0, 106.05263157894737], [10.0, 164.39999999999998], [11.0, 129.35714285714286], [12.0, 117.64], [13.0, 116.24000000000001], [14.0, 123.7391304347826], [15.0, 146.9047619047619], [16.0, 219.59999999999997], [17.0, 429.90909090909093], [18.0, 272.4117647058824], [19.0, 181.6774193548387], [20.0, 142.1], [21.0, 187.90909090909093], [22.0, 171.8275862068965], [23.0, 280.16666666666663], [24.0, 414.09999999999997], [25.0, 418.8666666666666], [26.0, 262.1481481481481], [27.0, 226.08695652173913], [28.0, 203.7741935483871], [29.0, 211.8181818181818], [30.0, 318.5], [31.0, 343.43999999999994], [32.0, 273.12500000000006], [33.0, 271.59259259259267], [34.0, 267.96000000000004], [35.0, 272.53846153846155], [36.0, 318.99999999999994], [37.0, 422.25], [38.0, 523.0], [39.0, 411.00000000000006], [40.0, 376.3703703703703], [41.0, 344.44000000000005], [42.0, 316.7586206896551], [43.0, 366.59999999999997], [44.0, 521.4166666666666], [45.0, 602.0625], [46.0, 565.0384615384615], [47.0, 395.8695652173913], [48.0, 385.76], [49.0, 407.0], [50.0, 470.1007857874958], [1.0, 911.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.375940445078136, 456.1427892611066]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 5629.166666666667, "minX": 1.79684472E12, "maxY": 862136.0166666667, "series": [{"data": [[1.79684478E12, 862136.0166666667], [1.79684472E12, 597783.15], [1.79684484E12, 263409.5]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684478E12, 18424.583333333332], [1.79684472E12, 12775.0], [1.79684484E12, 5629.166666666667]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684484E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 427.2525114155244, "minX": 1.79684472E12, "maxY": 474.0237454487897, "series": [{"data": [[1.79684478E12, 474.0237454487897], [1.79684472E12, 427.2525114155244], [1.79684484E12, 463.18186528497375]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684484E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 427.2255707762559, "minX": 1.79684472E12, "maxY": 474.01488048124105, "series": [{"data": [[1.79684478E12, 474.01488048124105], [1.79684472E12, 427.2255707762559], [1.79684484E12, 463.17564766839337]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684484E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79684472E12, "maxY": 2.828995433789964, "series": [{"data": [[1.79684478E12, 1.8317239195820838], [1.79684472E12, 2.828995433789964], [1.79684484E12, 0.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684484E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 16.0, "minX": 1.79684472E12, "maxY": 1070.0, "series": [{"data": [[1.79684478E12, 958.0], [1.79684472E12, 1070.0], [1.79684484E12, 911.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684478E12, 644.0], [1.79684472E12, 663.0], [1.79684484E12, 605.9000000000001]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684478E12, 854.0], [1.79684472E12, 882.0], [1.79684484E12, 805.69]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684478E12, 732.0], [1.79684472E12, 793.9499999999998], [1.79684484E12, 669.7999999999993]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684478E12, 284.0], [1.79684472E12, 16.0], [1.79684484E12, 293.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684478E12, 440.0], [1.79684472E12, 388.0], [1.79684484E12, 434.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684484E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 33.5, "minX": 13.0, "maxY": 842.0, "series": [{"data": [[13.0, 802.0], [53.0, 793.0], [56.0, 33.5], [58.0, 829.0], [59.0, 836.0], [63.0, 842.0], [62.0, 777.0], [68.0, 804.0], [69.0, 664.0], [74.0, 497.0], [72.0, 650.0], [79.0, 680.0], [80.0, 141.5], [81.0, 710.0], [82.0, 384.0], [87.0, 498.0], [88.0, 468.0], [89.0, 533.0], [91.0, 521.5], [93.0, 493.0], [94.0, 703.5], [95.0, 506.5], [97.0, 401.0], [98.0, 511.5], [96.0, 434.0], [99.0, 542.0], [101.0, 383.0], [100.0, 466.0], [103.0, 571.0], [106.0, 381.0], [105.0, 448.0], [107.0, 436.0], [104.0, 483.5], [108.0, 440.0], [110.0, 407.5], [111.0, 421.0], [109.0, 424.0], [113.0, 446.0], [112.0, 477.0], [114.0, 394.5], [117.0, 385.0], [118.0, 417.5], [116.0, 395.0], [121.0, 388.0], [120.0, 400.0], [123.0, 386.0], [122.0, 376.0], [126.0, 363.0], [124.0, 382.5], [127.0, 387.0], [132.0, 390.5], [129.0, 354.0], [128.0, 372.0], [137.0, 381.0], [149.0, 332.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 149.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 33.5, "minX": 13.0, "maxY": 842.0, "series": [{"data": [[13.0, 802.0], [53.0, 793.0], [56.0, 33.5], [58.0, 829.0], [59.0, 836.0], [63.0, 842.0], [62.0, 777.0], [68.0, 803.5], [69.0, 664.0], [74.0, 497.0], [72.0, 650.0], [79.0, 680.0], [80.0, 141.5], [81.0, 710.0], [82.0, 384.0], [87.0, 498.0], [88.0, 468.0], [89.0, 533.0], [91.0, 521.5], [93.0, 493.0], [94.0, 703.5], [95.0, 506.5], [97.0, 401.0], [98.0, 511.5], [96.0, 434.0], [99.0, 542.0], [101.0, 383.0], [100.0, 466.0], [103.0, 571.0], [106.0, 381.0], [105.0, 448.0], [107.0, 436.0], [104.0, 483.5], [108.0, 440.0], [110.0, 407.5], [111.0, 421.0], [109.0, 424.0], [113.0, 446.0], [112.0, 477.0], [114.0, 394.5], [117.0, 385.0], [118.0, 417.5], [116.0, 395.0], [121.0, 388.0], [120.0, 400.0], [123.0, 386.0], [122.0, 376.0], [126.0, 363.0], [124.0, 382.5], [127.0, 387.0], [132.0, 390.5], [129.0, 353.0], [128.0, 372.0], [137.0, 381.0], [149.0, 332.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 149.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 31.333333333333332, "minX": 1.79684472E12, "maxY": 105.3, "series": [{"data": [[1.79684478E12, 105.3], [1.79684472E12, 73.81666666666666], [1.79684484E12, 31.333333333333332]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684484E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 32.166666666666664, "minX": 1.79684472E12, "maxY": 105.28333333333333, "series": [{"data": [[1.79684478E12, 105.28333333333333], [1.79684472E12, 73.0], [1.79684484E12, 32.166666666666664]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684484E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 32.166666666666664, "minX": 1.79684472E12, "maxY": 105.28333333333333, "series": [{"data": [[1.79684478E12, 105.28333333333333], [1.79684472E12, 73.0], [1.79684484E12, 32.166666666666664]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684484E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 32.166666666666664, "minX": 1.79684472E12, "maxY": 105.28333333333333, "series": [{"data": [[1.79684478E12, 105.28333333333333], [1.79684472E12, 73.0], [1.79684484E12, 32.166666666666664]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684484E12, "title": "Total Transactions Per Second"}},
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

